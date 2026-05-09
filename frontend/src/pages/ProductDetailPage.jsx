import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'

export default function ProductDetailPage() {
  const { slug } = useParams()
  const navigate  = useNavigate()
  const product   = PRODUCTS.find(p => p.slug === slug)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-12">
        <p style={{ fontFamily: 'var(--font-archivo)', fontSize: '24px' }}>Producto no encontrado.</p>
        <Link to="/" style={{ color: 'var(--color-secondary-container)', marginTop: '16px' }}>← Volver al inicio</Link>
      </div>
    )
  }

  return <ProductDetail product={product} />
}

const GENDER_CATS = new Set(['hombres', 'mujeres'])
const CATEGORY_LABELS = {
  'calzados':      'CALZADO',
  'botines':       'BOTINES',
  'botas':         'BOTAS',
  'pantalones':    'PANTALONES',
  'remera':        'REMERAS',
  'camperas-buzos':'CAMPERAS Y BUZOS',
  'equipamiento':  'EQUIPAMIENTO',
  'dama':          'MUJER',
  'ropa':          'ROPA',
}

function ProductDetail({ product }) {
  const [activeColor, setActiveColor] = useState(0)
  const [activeSize,  setActiveSize]  = useState(null)
  const [mainImg,     setMainImg]     = useState(product.colors[0].img)

  // Precarga todas las imágenes del producto en segundo plano
  useEffect(() => {
    const srcs = product.colors.flatMap(c => c.gallery ?? [c.img])
    srcs.forEach(src => { const img = new Image(); img.src = src })
  }, [product])

  const color   = product.colors[activeColor]
  const gallery = color.gallery ?? [color.img]

  function handleColorChange(i) {
    setActiveColor(i)
    setMainImg(product.colors[i].img)
    setActiveSize(null)
  }

  function handleThumb(img) {
    setMainImg(img)
  }

  return (
    <div
      className="mx-auto px-12"
      style={{ maxWidth: 'var(--spacing-container-max)', paddingTop: '40px', paddingBottom: '80px' }}
    >
      <div className="flex flex-col lg:flex-row gap-12">

        {/* ── LEFT: thumbnails + main image ── */}
        <div className="flex-1 flex gap-3" style={{ minWidth: 0 }}>

          {/* Thumbnails — vertical column on the left */}
          {gallery.length > 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => handleThumb(img)}
                  style={{
                    width: '72px', height: '72px', flexShrink: 0, padding: 0,
                    border: mainImg === img
                      ? '2px solid var(--color-primary)'
                      : '2px solid var(--color-outline-variant)',
                    cursor: 'pointer', background: 'none', overflow: 'hidden',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}

          {/* Main image */}
          <div
            style={{
              flex: 1, minWidth: 0,
              backgroundColor: 'var(--color-surface-container-low)',
              aspectRatio: '1 / 1',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <img
              src={mainImg}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.2s' }}
            />
            {product.badge && (
              <span
                style={{
                  position: 'absolute', top: '16px', left: '16px',
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600',
                  letterSpacing: '0.08em', padding: '4px 10px',
                }}
              >
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* ── RIGHT: info ── */}
        <div style={{ width: '100%', maxWidth: '480px', flexShrink: 0 }}>

          {/* Breadcrumb */}
          {(() => {
            const catSlug  = product.categories.find(c => !GENDER_CATS.has(c)) ?? product.categories[0]
            const catLabel = CATEGORY_LABELS[catSlug] ?? catSlug.toUpperCase()
            const items    = [{ to: '/', label: 'INICIO' }, { to: `/categoria/${catSlug}`, label: catLabel }]
            return (
              <nav style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '24px' }}>
                {items.map((item, i, arr) => (
                  <span key={item.to} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Link
                      to={item.to}
                      style={{
                        fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600',
                        letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                        textDecoration: 'none',
                      }}
                    >
                      {item.label}
                    </Link>
                    {i < arr.length - 1 && (
                      <span style={{ color: 'var(--color-outline)', fontSize: '11px' }}>/</span>
                    )}
                  </span>
                ))}
              </nav>
            )
          })()}

          {/* Name */}
          <h1
            style={{
              fontFamily: 'var(--font-archivo)', fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: '700', letterSpacing: '-0.02em', lineHeight: '1.1',
              color: 'var(--color-on-surface)', margin: '0 0 12px',
            }}
          >
            {product.name}
          </h1>

          {/* Feature tag */}
          <span
            style={{
              fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600',
              letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
              display: 'block', marginBottom: '16px',
            }}
          >
            {product.feature}
          </span>

          {/* Price */}
          <p
            style={{
              fontFamily: 'var(--font-archivo)', fontSize: '26px', fontWeight: '700',
              color: 'var(--color-on-surface)', margin: '0 0 32px',
            }}
          >
            {product.price > 0 ? `$${product.price.toLocaleString('es-AR')}` : 'Consultar precio'}
          </p>

          <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--color-outline-variant)', marginBottom: '28px' }} />

          {/* Color */}
          <div style={{ marginBottom: '28px' }}>
            <p style={{
              fontFamily: 'var(--font-geist)', fontSize: '12px', fontWeight: '600',
              letterSpacing: '0.06em', color: 'var(--color-on-surface)', marginBottom: '12px',
            }}>
              COLOR: <span style={{ color: 'var(--color-on-surface-variant)' }}>{color.label}</span>
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => handleColorChange(i)}
                  title={c.label}
                  style={{
                    width: '32px', height: '32px', backgroundColor: c.hex, padding: 0,
                    border: activeColor === i
                      ? '3px solid var(--color-on-surface)'
                      : '2px solid var(--color-outline-variant)',
                    cursor: 'pointer', outline: 'none', borderRadius: 0,
                    boxShadow: activeColor === i ? '0 0 0 1px var(--color-surface-container-lowest) inset' : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <p style={{
                fontFamily: 'var(--font-geist)', fontSize: '12px', fontWeight: '600',
                letterSpacing: '0.06em', color: 'var(--color-on-surface)', margin: 0,
              }}>
                TALLE: <span style={{ color: 'var(--color-on-surface-variant)' }}>{activeSize ?? '—'}</span>
              </p>
              <button
                style={{
                  fontFamily: 'var(--font-geist)', fontSize: '11px', fontWeight: '600',
                  letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  textDecoration: 'underline', padding: 0,
                }}
              >
                Guía de talles
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setActiveSize(size)}
                  style={{
                    width: '52px', height: '40px',
                    border: activeSize === size
                      ? '2px solid var(--color-primary)'
                      : '2px solid var(--color-outline-variant)',
                    backgroundColor: activeSize === size ? 'var(--color-primary)' : 'transparent',
                    color: activeSize === size ? 'var(--color-on-primary)' : 'var(--color-on-surface)',
                    fontFamily: 'var(--font-geist)', fontSize: '13px', fontWeight: '600',
                    cursor: 'pointer', borderRadius: 0,
                    transition: 'none',
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: 'var(--font-inter)', fontSize: '15px', lineHeight: '1.6',
              color: 'var(--color-on-surface-variant)', margin: '0 0 32px',
            }}
          >
            {product.description}
          </p>

          {/* WhatsApp CTA */}
          <a
            href="https://wa.me/542494308418"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
              width: '100%', padding: '18px',
              backgroundColor: 'var(--color-primary)',
              fontFamily: 'var(--font-archivo)', fontSize: '16px', fontWeight: '700',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              color: 'var(--color-on-primary)', textDecoration: 'none',
              border: 'none', borderRadius: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'var(--color-secondary-container)' }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'var(--color-primary)' }}
          >
            <span className="material-symbols-outlined fill" style={{ fontSize: '22px' }}>chat</span>
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
