import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Borcego PVC
import botinImg03 from '../../assets/productos/calzado/botin-trabajo-pvc/botin-trabajo-pvc-03.jpg'
import botinImg04 from '../../assets/productos/calzado/botin-trabajo-pvc/botin-trabajo-pvc-04.jpg'
import botinImg05 from '../../assets/productos/calzado/botin-trabajo-pvc/botin-trabajo-pvc-05.jpg'

// Bombacha Grafa Mensual
import bombachaImg01 from '../../assets/productos/pantalon/bombacha-grafa-mensual/bombacha-grafa-mensual-01.jpg'
import bombachaImg03 from '../../assets/productos/pantalon/bombacha-grafa-mensual/bombacha-grafa-mensual-03.jpg'
import bombachaImg04 from '../../assets/productos/pantalon/bombacha-grafa-mensual/bombacha-grafa-mensual-04.jpg'
import bombachaImg05 from '../../assets/productos/pantalon/bombacha-grafa-mensual/bombacha-grafa-mensual-05.jpg'

// Botín Trabajo Cuero
import cueroImg01 from '../../assets/productos/calzado/botin-trabajo-cuero/botin-trabajo-cuero-01.jpg'
import cueroImg02 from '../../assets/productos/calzado/botin-trabajo-cuero/botin-trabajo-cuero-02.jpg'
import cueroImg03 from '../../assets/productos/calzado/botin-trabajo-cuero/botin-trabajo-cuero-03.jpg'

// Pantalón Cargo
import cargoImg01 from '../../assets/productos/pantalon/pantalon-cargo/pantalon-cargo-01.jpg'
import cargoImg02 from '../../assets/productos/pantalon/pantalon-cargo/pantalon-cargo-02.jpg'

// Puma Urbano
import pumaImg01 from '../../assets/productos/calzado/puma-urbano/puma-urbano-01.jpg'
import pumaImg02 from '../../assets/productos/calzado/puma-urbano/puma-urbano-02.jpg'

// Bota Adulto
import botaImg01 from '../../assets/productos/calzado/bota-adulto/bota-adulto.jpg'
import botaImg02 from '../../assets/productos/calzado/bota-adulto/bota-adulto-02.jpg'

// Deportiva NB
import nbImg01 from '../../assets/productos/calzado/deportiva-nb/deportiva-nb-01.jpg'
import nbImg02 from '../../assets/productos/calzado/deportiva-nb/deportiva-nb-02.jpg'

const PRODUCTS = [
  {
    id: 1,
    slug: 'borcego-pvc-bochin',
    name: 'Borcego Usos Múltiples',
    price: 0,
    badge: 'NUEVO',
    feature: 'PUNTERA NYLON · SUELA TRV',
    rating: null,
    colors: [
      { hex: '#1a1a1a', img: botinImg04 },
      { hex: '#3d4a2e', img: botinImg05 },
      { hex: '#6b3a2a', img: botinImg03 },
    ],
    extraColors: 0,
    img: botinImg04,
  },
  {
    id: 2,
    slug: 'bombacha-grafa-mensual',
    name: 'Bombacha de Grafa Mensual',
    price: 0,
    badge: null,
    feature: 'GRAFA · TIRO ALTO',
    rating: null,
    colors: [
      { hex: '#1a1a2e', img: bombachaImg05 },
      { hex: '#6b4c3b', img: bombachaImg03 },
      { hex: '#c4a882', img: bombachaImg04 },
    ],
    extraColors: 0,
    img: bombachaImg01,
  },
  {
    id: 3,
    slug: 'botin-trabajo-cuero',
    name: 'Botín de Trabajo Cuero',
    price: 0,
    badge: null,
    feature: 'CUERO GENUINO · SUELA TR',
    rating: null,
    colors: [
      { hex: '#1a1a1a', img: cueroImg01 },
      { hex: '#2a2a2a', img: cueroImg02 },
      { hex: '#1c1c1c', img: cueroImg03 },
    ],
    extraColors: 0,
    img: cueroImg02,
  },
  {
    id: 4,
    slug: 'pantalon-cargo',
    name: 'Pantalón Cargo',
    price: 0,
    badge: null,
    feature: 'MULTI-BOLSILLOS · REFORZADO',
    rating: null,
    colors: [
      { hex: '#1a1a1a', img: cargoImg02 },
      { hex: '#5a4a2a', img: cargoImg01 },
      { hex: '#4a5a3a', img: cargoImg01 },
    ],
    extraColors: 0,
    img: cargoImg01,
  },
  {
    id: 5,
    slug: 'puma-urbano',
    name: 'Puma Urbano',
    price: 0,
    badge: 'NUEVO',
    feature: 'SUELA EVA · LIVIANA',
    rating: null,
    colors: [
      { hex: '#1a1a1a', img: pumaImg01 },
      { hex: '#5a6a7a', img: pumaImg02 },
    ],
    extraColors: 0,
    img: pumaImg01,
  },
  {
    id: 6,
    slug: 'bota-adulto',
    name: 'Bota de Lluvia Adulto',
    price: 0,
    badge: null,
    feature: 'PVC · IMPERMEABLE',
    rating: null,
    colors: [
      { hex: '#1a1a1a', img: botaImg01 },
      { hex: '#1a3a5c', img: botaImg02 },
    ],
    extraColors: 0,
    img: botaImg01,
  },
  {
    id: 7,
    slug: 'deportiva-nb',
    name: 'Deportiva NB',
    price: 0,
    badge: null,
    feature: 'CUERO · SUELA BLANCA',
    rating: null,
    colors: [
      { hex: '#6a6a6a', img: nbImg01 },
      { hex: '#1a1a1a', img: nbImg02 },
    ],
    extraColors: 0,
    img: nbImg01,
  },
]

const CARD_WIDTH_PX = 300
const GAP_PX = 16
const CLONE = 4 // items cloned at each end

// Track: [last 4, ...all, first 4]  — index starts at CLONE
const CLONED_ITEMS = [
  ...PRODUCTS.slice(-CLONE).map(p => ({ ...p, id: `pre-${p.id}` })),
  ...PRODUCTS,
  ...PRODUCTS.slice(0, CLONE).map(p => ({ ...p, id: `post-${p.id}` })),
]

export default function ProductCarousel() {
  const [index, setIndex]       = useState(CLONE)  // start at first real item
  const [animated, setAnimated] = useState(true)
  const sliding = useRef(false)

  // Real index for progress bar (0-based within PRODUCTS)
  const realIndex = (index - CLONE + PRODUCTS.length) % PRODUCTS.length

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
        setIndex(index + PRODUCTS.length)
      } else if (index >= CLONE + PRODUCTS.length) {
        setAnimated(false)
        setIndex(index - PRODUCTS.length)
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
              width: `${((realIndex + 1) / PRODUCTS.length) * 100}%`,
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
