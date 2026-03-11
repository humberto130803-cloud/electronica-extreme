import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const valores = [
  'Técnicos especializados con amplia experiencia',
  'Diagnóstico rápido y preciso de tu equipo',
  'Repuestos originales y de alta calidad',
  'Garantía en todas nuestras reparaciones',
  'Atención personalizada y trato confiable',
  'Gran variedad de productos electrónicos',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              <img
                src={siteConfig.imagenes.local}
                alt="Electrónica Extreme - Local"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
              {/* Gold frame accent */}
              <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[#C9A84C]" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[#C9A84C]" />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 lg:right-8 bg-[#C9A84C] text-[#0A0A0A] p-6 shadow-2xl"
            >
              <div className="text-center">
                <span className="font-heading text-3xl font-black block leading-none">4.4</span>
                <span className="font-body text-xs tracking-widest uppercase">Google</span>
                <div className="flex justify-center mt-1 gap-0.5">
                  {[1,2,3,4].map(s => (
                    <span key={s} className="text-[#0A0A0A] text-xs">★</span>
                  ))}
                  <span className="text-[#0A0A0A]/40 text-xs">★</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-3">
              Quiénes somos
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0E8] tracking-wider mb-4 leading-tight">
              Tu Tienda de<br />
              <span className="text-[#C9A84C]">Confianza</span>
            </h2>
            <div className="w-16 h-[1px] bg-[#C9A84C] mb-6" />

            <p className="font-body text-[#A0A0A0] leading-relaxed font-light mb-4 tracking-wide">
              En <strong className="text-[#F5F0E8] font-medium">Electrónica Extreme</strong> somos tu destino de confianza en Panamá para todo lo relacionado con artículos electrónicos. Desde la reparación de tu celular hasta la venta de accesorios y repuestos.
            </p>
            <p className="font-body text-[#A0A0A0] leading-relaxed font-light mb-8 tracking-wide">
              Nuestros clientes nos eligen por nuestra atención personalizada, la gran variedad de productos que ofrecemos y la calidad comprobada de nuestro trabajo técnico. Cada equipo que entra a nuestro taller sale funcionando al máximo.
            </p>

            <ul className="space-y-3 mb-8">
              {valores.map((valor, i) => (
                <motion.li
                  key={valor}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 font-body text-sm text-[#F5F0E8]/80 font-light tracking-wide"
                >
                  <FaCheckCircle className="text-[#C9A84C] text-base flex-shrink-0 mt-0.5" />
                  {valor}
                </motion.li>
              ))}
            </ul>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-body text-sm tracking-widest text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#E8C97A] px-8 py-4 uppercase transition-all duration-300"
            >
              Contáctanos hoy
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
