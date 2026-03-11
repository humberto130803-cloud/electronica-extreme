import { motion } from 'framer-motion'
import { FaStar, FaTools, FaShieldAlt, FaHeadset } from 'react-icons/fa'

const stats = [
  { icon: FaStar, valor: '4.4★', etiqueta: 'Calificación Google' },
  { icon: FaTools, valor: '6+', etiqueta: 'Servicios Especializados' },
  { icon: FaShieldAlt, valor: '100%', etiqueta: 'Garantía en Reparaciones' },
  { icon: FaHeadset, valor: '1-to-1', etiqueta: 'Atención Personalizada' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#1A1A1A] border-y border-[#C9A84C]/20 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#C9A84C]/20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.etiqueta}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-4 py-2"
            >
              <stat.icon className="text-[#C9A84C] text-2xl mb-2" />
              <span className="font-heading text-2xl font-bold text-[#C9A84C] tracking-wider">{stat.valor}</span>
              <span className="font-body text-xs tracking-widest text-[#A0A0A0] uppercase mt-1">{stat.etiqueta}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
