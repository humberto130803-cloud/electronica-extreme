import { motion } from 'framer-motion'
import {
  FaMobileAlt, FaLaptop, FaTabletAlt, FaGamepad, FaStore, FaTv
} from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaMobileAlt, FaLaptop, FaTabletAlt, FaGamepad, FaStore, FaTv
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${siteConfig.imagenes.servicios})` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-3">
            Lo que hacemos
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0E8] tracking-wider mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto mb-4" />
          <p className="font-body text-[#A0A0A0] max-w-xl mx-auto font-light tracking-wide">
            Reparación profesional y venta de artículos electrónicos con la más alta calidad y atención personalizada.
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.servicios.map((servicio, i) => {
            const Icon = iconMap[servicio.icono]
            return (
              <motion.div
                key={servicio.titulo}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#1A1A1A]/80 border border-[#C9A84C]/10 hover:border-[#C9A84C]/60 p-8 transition-all duration-400 hover:bg-[#1A1A1A] cursor-default"
                style={{ transition: 'border-color 0.4s, background 0.4s, box-shadow 0.4s' }}
                whileHover={{ boxShadow: '0 0 30px rgba(201,168,76,0.12)' }}
              >
                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#C9A84C]/30 group-hover:border-[#C9A84C]/80 transition-colors duration-400" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#C9A84C]/30 group-hover:border-[#C9A84C]/80 transition-colors duration-400" />

                {Icon && (
                  <div className="w-12 h-12 flex items-center justify-center border border-[#C9A84C]/30 group-hover:border-[#C9A84C] mb-5 transition-colors duration-400">
                    <Icon className="text-[#C9A84C] text-xl" />
                  </div>
                )}

                <h3 className="font-heading text-lg font-semibold text-[#F5F0E8] tracking-wider mb-3 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {servicio.titulo}
                </h3>
                <p className="font-body text-sm text-[#A0A0A0] leading-relaxed font-light">
                  {servicio.descripcion}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-14"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-sm tracking-widest text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#E8C97A] px-10 py-4 uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(201,168,76,0.3)]"
          >
            ¿Necesitas una reparación? Escríbenos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
