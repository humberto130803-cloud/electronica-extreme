import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function StarRating({ count }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <FaStar
          key={s}
          className={s <= count ? 'text-[#C9A84C]' : 'text-[#A0A0A0]/30'}
          size={14}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const resenas = siteConfig.resenas
  const prev = () => setCurrent((c) => (c - 1 + resenas.length) % resenas.length)
  const next = () => setCurrent((c) => (c + 1) % resenas.length)

  return (
    <section id="resenas" className="py-24 bg-[#1A1A1A] relative overflow-hidden">
      {/* Decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span className="font-heading text-[15vw] font-black text-[#C9A84C]/[0.03] tracking-widest whitespace-nowrap">
          RESEÑAS
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-3">
            Opiniones de clientes
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0E8] tracking-wider mb-4">
            Lo Que Dicen
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto mb-4" />
          <div className="flex items-center justify-center gap-2">
            <span className="font-heading text-3xl font-bold text-[#C9A84C]">{siteConfig.calificacion}</span>
            <StarRating count={Math.round(siteConfig.calificacion)} />
            <span className="font-body text-sm text-[#A0A0A0]">en Google</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-[#0A0A0A] border border-[#C9A84C]/20 p-10 md:p-14 text-center relative"
            >
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#C9A84C]/40" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#C9A84C]/40" />

              <FaQuoteLeft className="text-[#C9A84C]/30 text-5xl mx-auto mb-6" />

              <blockquote className="font-body text-xl md:text-2xl text-[#F5F0E8]/90 font-light italic leading-relaxed mb-8 tracking-wide">
                "{resenas[current].texto}"
              </blockquote>

              <div className="flex flex-col items-center gap-2">
                <StarRating count={resenas[current].calificacion} />
                <span className="font-heading text-sm tracking-widest text-[#C9A84C] uppercase">
                  {resenas[current].nombre}
                </span>
                <span className="font-body text-xs text-[#A0A0A0] tracking-widest uppercase">
                  Cliente verificado · Google Maps
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 border border-[#C9A84C]/30 hover:border-[#C9A84C] flex items-center justify-center text-[#C9A84C] transition-colors"
              aria-label="Anterior"
            >
              <FaChevronLeft size={12} />
            </button>

            <div className="flex gap-2">
              {resenas.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 transition-all duration-300 ${
                    i === current ? 'bg-[#C9A84C] w-6' : 'bg-[#C9A84C]/30'
                  }`}
                  aria-label={`Reseña ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-[#C9A84C]/30 hover:border-[#C9A84C] flex items-center justify-center text-[#C9A84C] transition-colors"
              aria-label="Siguiente"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
