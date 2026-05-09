import { Link } from 'react-router-dom'
import botinImg04 from '../../assets/productos/calzado/botin-trabajo-pvc/botin-trabajo-pvc-04.jpg'
import botinImg06 from '../../assets/productos/calzado/botin-trabajo-pvc/botin-trabajo-pvc-06.jpg'

const FEATURES = ['PUNTERA NYLON', 'SUELA TRV', 'FORRADO MESH']

export default function FeaturedProduct() {
  return (
    <section id="destacados" className="flex flex-col md:flex-row min-h-[820px] md:min-h-[900px] mb-16">
      {/* Imagen */}
      <div className="relative w-full md:w-[58%] overflow-hidden bg-[#f0ece4] min-h-[580px]">
        <img
          src={botinImg04}
          alt="Borcego Usos Múltiples"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Badge superpuesto */}
        <span className="absolute top-5 left-5 bg-[var(--color-secondary)] text-white text-[10px] font-bold tracking-widest px-3 py-1 font-[Geist,monospace]">
          NUEVO
        </span>
      </div>

      {/* Contenido */}
      <div className="w-full md:w-[42%] bg-[#2a2624] flex items-center">
        <div className="px-10 py-14 md:px-16 md:py-0 max-w-lg">
          {/* Label categoría */}
          <p className="text-[var(--color-secondary)] text-[11px] font-bold tracking-[0.2em] mb-4 font-[Geist,monospace]">
            CALZADO DE TRABAJO
          </p>

          {/* Headline */}
          <h2 className="text-white font-[Archivo_Narrow,sans-serif] font-bold text-4xl md:text-5xl leading-none uppercase mb-6">
            CONSTRUIDO<br />PARA<br />RESISTIR.
          </h2>

          {/* Features técnicos */}
          <div className="flex flex-wrap gap-2 mb-6">
            {FEATURES.map(f => (
              <span
                key={f}
                className="border border-white/30 text-white/70 text-[9px] tracking-widest px-2.5 py-1 font-[Geist,monospace]"
              >
                {f}
              </span>
            ))}
          </div>

          {/* Descripción */}
          <p className="text-white/60 text-sm leading-relaxed mb-10 font-[Inter,sans-serif]">
            Fabricado en PU, PVC y Cuero. Forrado con tela Mesh espumada.
            Suela TRV antideslizante y puntera de protección en Nylon.
            Listo para las jornadas más exigentes.
          </p>

          {/* CTA */}
          <Link
            to="/producto/borcego-pvc-bochin"
            className="inline-block bg-white text-black text-sm font-bold tracking-widest px-8 py-4 uppercase font-[Inter,sans-serif] hover:bg-[var(--color-secondary)] hover:text-white transition-none"
          >
            VER PRODUCTO
          </Link>
        </div>
      </div>
    </section>
  )
}
