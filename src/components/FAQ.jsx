import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function FaqItem({ pregunta, respuesta, index }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`border-b border-[#C9A84C]/15 transition-colors duration-300 ${open ? 'border-[#C9A84C]/40' : ''}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
      >
        <span className={`font-body text-sm md:text-base tracking-wide font-medium transition-colors duration-300 ${open ? 'text-[#C9A84C]' : 'text-[#F5F0E8]'} group-hover:text-[#C9A84C]`}>
          {pregunta}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 border flex items-center justify-center transition-all duration-300 ${open ? 'border-[#C9A84C] bg-[#C9A84C] text-[#0A0A0A]' : 'border-[#C9A84C]/30 text-[#C9A84C]'}`}>
          {open ? <FaMinus size={10} /> : <FaPlus size={10} />}
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="font-body text-sm text-[#A0A0A0] leading-relaxed font-light pb-6 tracking-wide pr-12">
              {respuesta}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-body text-xs tracking-[0.4em] text-[#C9A84C] uppercase block mb-3">
            Preguntas frecuentes
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#F5F0E8] tracking-wider mb-4">
            FAQ
          </h2>
          <div className="w-20 h-[1px] bg-[#C9A84C] mx-auto mb-4" />
          <p className="font-body text-[#A0A0A0] max-w-xl mx-auto font-light tracking-wide">
            Resolvemos tus dudas antes de que visites nuestro local o nos escribas.
          </p>
        </motion.div>

        {/* FAQ items */}
        <div>
          {siteConfig.faq.map((item, i) => (
            <FaqItem
              key={item.pregunta}
              pregunta={item.pregunta}
              respuesta={item.respuesta}
              index={i}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-[#A0A0A0] mb-4 tracking-wide">
            ¿Tienes otra pregunta? No dudes en contactarnos.
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-body text-sm tracking-widest text-[#0A0A0A] bg-[#C9A84C] hover:bg-[#E8C97A] px-8 py-4 uppercase transition-all duration-300"
          >
            Pregúntanos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
