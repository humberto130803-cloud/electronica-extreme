import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-3">
            Visítanos
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0E8] tracking-wider mb-4">
            Nuestra Ubicación
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 flex flex-col gap-6"
          >
            {/* Address */}
            <div className="bg-[#1A1A1A] border border-[#C9A84C]/10 p-6 relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]/40" />
              <FaMapMarkerAlt className="text-[#C9A84C] text-xl mb-3" />
              <h3 className="font-heading text-sm tracking-widest text-[#F5F0E8] uppercase mb-2">Dirección</h3>
              <p className="font-body text-sm text-[#A0A0A0] leading-relaxed font-light">
                {siteConfig.direccion}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-[#1A1A1A] border border-[#C9A84C]/10 p-6 relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]/40" />
              <FaPhone className="text-[#C9A84C] text-xl mb-3" />
              <h3 className="font-heading text-sm tracking-widest text-[#F5F0E8] uppercase mb-2">Teléfono</h3>
              <a
                href={`tel:${siteConfig.telefonoFormato}`}
                className="font-body text-2xl font-light text-[#C9A84C] tracking-wide hover:text-[#E8C97A] transition-colors"
              >
                {siteConfig.telefono}
              </a>
            </div>

            {/* Hours */}
            <div className="bg-[#1A1A1A] border border-[#C9A84C]/10 p-6 relative">
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]/40" />
              <h3 className="font-heading text-sm tracking-widest text-[#F5F0E8] uppercase mb-4">Horario de Atención</h3>
              <div className="space-y-2">
                {siteConfig.horario.map((h) => (
                  <div key={h.dia} className="flex justify-between items-center">
                    <span className="font-body text-sm text-[#A0A0A0] font-light">{h.dia}</span>
                    <span className="font-body text-sm text-[#C9A84C] font-medium italic">{h.horas}</span>
                  </div>
                ))}
              </div>
              <p className="font-body text-xs text-[#A0A0A0]/60 mt-3 italic">
                * Consultar horario exacto con el establecimiento
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1db954] text-white font-body text-sm tracking-widest uppercase px-6 py-4 transition-colors duration-300"
            >
              <FaWhatsapp className="text-xl" />
              Escribir por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative border border-[#C9A84C]/20 overflow-hidden h-full min-h-[400px]">
              <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#C9A84C] z-10" />
              <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#C9A84C] z-10" />
              <iframe
                title="Electrónica Extreme ubicación"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.8!2d-79.5209!3d8.9884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8b48c2b0001%3A0x1!2sElectr%C3%B3nica+Extreme!5e0!3m2!1ses!2spa!4v1699900000000"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)', minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
