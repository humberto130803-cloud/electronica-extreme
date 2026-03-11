import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=1920&q=80)` }}
      />
      <div className="absolute inset-0 bg-[#0A0A0A]/88" />
      {/* Gold horizontal lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/60 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-4">
            ¿Listo para empezar?
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-[#F5F0E8] tracking-wider mb-4 leading-tight">
            Tu Equipo Merece<br />
            <span className="text-[#C9A84C]">Lo Mejor</span>
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto mb-6" />
          <p className="font-body text-lg text-[#F5F0E8]/70 font-light tracking-wide mb-10 max-w-2xl mx-auto">
            No dejes que un equipo dañado te frene. Contáctanos hoy y obtén un diagnóstico rápido y profesional para tu dispositivo.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#C9A84C] hover:bg-[#E8C97A] text-[#0A0A0A] font-body font-semibold text-sm tracking-widest uppercase px-10 py-4 transition-all duration-300 shadow-[0_4px_20px_rgba(201,168,76,0.4)] hover:shadow-[0_6px_30px_rgba(201,168,76,0.6)]"
            >
              <FaWhatsapp className="text-xl" />
              Contáctanos por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.telefonoFormato}`}
              className="flex items-center gap-3 border border-[#C9A84C]/50 hover:border-[#C9A84C] text-[#C9A84C] font-body text-sm tracking-widest uppercase px-10 py-4 transition-all duration-300"
            >
              <FaPhone />
              {siteConfig.telefono}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
