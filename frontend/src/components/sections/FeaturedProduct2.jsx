import { Link } from 'react-router-dom'
import bombachaImg01 from '../../assets/productos/pantalon/bombacha-grafa-mensual/bombacha-grafa-mensual-01.jpg'

const FEATURES = ['GRAFA', 'TIRO ALTO', 'BOLSILLOS']

export default function FeaturedProduct2() {
  return (
    <section className="flex flex-col-reverse md:flex-row min-h-[820px] md:min-h-[900px] mb-16">
      {/* Contenido */}
      <div className="w-full md:w-[42%] bg-[#f0ece4] flex items-center">
        <div className="px-10 py-14 md:px-16 md:py-0 max-w-lg">
          {/* Label categoría */}
          <p className="text-[#974900] text-[11px] font-bold tracking-[0.2em] mb-4 font-[Geist,monospace]">
            PANTALÓN DE TRABAJO
          </p>

          {/* Headline */}
          <h2 className="text-black font-[Archivo_Narrow,sans-serif] font-bold text-4xl md:text-5xl leading-none uppercase mb-6">
            TELA QUE<br />AGUANTA<br />TODO.
          </h2>

          {/* Features técnicos */}
          <div className="flex flex-wrap gap-2 mb-6">
            {FEATURES.map(f => (
              <span
                key={f}
                className="border border-black/30 text-black/60 text-[9px] tracking-widest px-2.5 py-1 font-[Geist,monospace]"
              >
                {f}
              </span>
            ))}
          </div>

          {/* Descripción */}
          <p className="text-black/60 text-sm leading-relaxed mb-10 font-[Inter,sans-serif]">
            Confeccionada en tela grafa de alta resistencia. Tiro alto para mayor
            comodidad en largas jornadas. Diseño clásico con bolsillos funcionales.
          </p>

          {/* CTA */}
          <Link
            to="/producto/bombacha-grafa-mensual"
            className="inline-block bg-black text-white text-sm font-bold tracking-widest px-8 py-4 uppercase font-[Inter,sans-serif] hover:bg-[#974900] hover:text-white transition-none"
          >
            VER PRODUCTO
          </Link>
        </div>
      </div>

      {/* Imagen */}
      <div className="relative w-full md:w-[58%] overflow-hidden bg-[#f0ece4] min-h-[580px]">
        <img
          src={bombachaImg01}
          alt="Bombacha de Grafa Mensual"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </div>
    </section>
  )
}
